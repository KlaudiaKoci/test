using DentalK.Server.Model;
using Microsoft.AspNetCore.Mvc;
using System.Net.Http;
namespace DentalK.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class NewsController : ControllerBase
    {
        private readonly IHttpClientFactory _httpClientFactory;

        public NewsController(IHttpClientFactory httpClientFactory)
        {
            _httpClientFactory = httpClientFactory;
        }

        [HttpGet]
        public async Task<IActionResult> GetNews()
        {
            var client = _httpClientFactory.CreateClient();

         
            string newsApiUrl = "https://api.ansa.it/news-feed";

            try
            {
                //var news = await client.GetFromJsonAsync<List<News>>(newsApiUrl); Erorr: serve Api Key
                var news = new List<News>
                {
                    new News { Title = "News 1", Url = "https://example.com/1" },
                    new News { Title = "News 2", Url = "https://example.com/2" },
                    new News { Title = "News 3", Url = "https://example.com/3" }
                };
                return Ok(news);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Errore durante il recupero delle notizie: {ex.Message}");
            }
        }
    }
}
