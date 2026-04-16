import json
import redis
import os
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from django.shortcuts import get_object_or_404
from .models import Prompt

redis_client = redis.Redis(
    host=os.environ.get('REDIS_HOST', 'localhost'),
    port=int(os.environ.get('REDIS_PORT', 6379)),
    decode_responses=True
)

def prompt_to_dict(prompt):
    return {
        'id': str(prompt.id),
        'title': prompt.title,
        'content': prompt.content,
        'complexity': prompt.complexity,
        'created_at': prompt.created_at.isoformat()
    }

@csrf_exempt
@require_http_methods(["GET", "POST"])
def prompt_list_create(request):
    if request.method == "GET":
        prompts = Prompt.objects.all().order_by('-created_at')
        return JsonResponse([prompt_to_dict(p) for p in prompts], safe=False)
    
    elif request.method == "POST":
        try:
            data = json.loads(request.body)
            # Basic validation
            title = data.get('title', '').strip()
            content = data.get('content', '').strip()
            complexity = data.get('complexity')
            
            if len(title) < 3:
                return JsonResponse({'error': 'Title must be at least 3 characters'}, status=400)
            if len(content) < 20:
                return JsonResponse({'error': 'Content must be at least 20 characters'}, status=400)
            if not isinstance(complexity, int) or not (1 <= complexity <= 10):
                return JsonResponse({'error': 'Complexity must be an integer between 1 and 10'}, status=400)
                
            prompt = Prompt.objects.create(
                title=title,
                content=content,
                complexity=complexity
            )
            return JsonResponse(prompt_to_dict(prompt), status=201)
        except json.JSONDecodeError:
            return JsonResponse({'error': 'Invalid JSON'}, status=400)

@require_http_methods(["GET"])
def prompt_detail(request, pk):
    prompt = get_object_or_404(Prompt, id=pk)
    
    # Increment view count in Redis
    redis_key = f"prompt:{pk}:views"
    try:
        view_count = redis_client.incr(redis_key)
    except redis.RedisError:
        # Fallback if Redis is down
        view_count = 0
        
    data = prompt_to_dict(prompt)
    data['view_count'] = view_count
    return JsonResponse(data)
