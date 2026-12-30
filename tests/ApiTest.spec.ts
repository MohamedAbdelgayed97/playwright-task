import { test, expect } from "@playwright/test";
import usersEndpoints from "../pages/ApiEndpoints/endpoints/usersEndpoints";
import postsEndpoints from "../pages/ApiEndpoints/endpoints/postsEndpoints";
let response;
let jsonResponse;

//tests
test.describe("API Tests", () => {
  test("should return a 200 status for the get request", async ({request}) => {
    //  response = await request.get("https://jsonplaceholder.typicode.com/posts");
    response = await usersEndpoints.getusers(request);

    expect(response.status()).toBe(200);
  });

  // dummyjson data: post id 10 belongs to userId 144 (jsonplaceholder data is different)
  test("Getting the Title when the id = 10", async ({ request }) => {
    response = await postsEndpoints.getPostById(request, 10);
    expect(response.status()).toBe(200);

    jsonResponse = await response.json();
    console.log(jsonResponse.title);

    expect(jsonResponse.id).toBe(10);
    expect(jsonResponse.userId).toBe(144);
    expect(jsonResponse.title).toBe("They rushed out the door.");
  });
});
