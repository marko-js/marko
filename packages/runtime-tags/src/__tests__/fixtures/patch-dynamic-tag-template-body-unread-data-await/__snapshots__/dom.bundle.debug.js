// tags/wide.marko
const $template$1 = "<main class=wide><!></main>";
const $walks$1 = "D%l";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag$1;
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var wide_default = /*@__PURE__*/ _template("__tests__/tags/wide.marko", $template$1, "D%l", 0, $input$1);

// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $await_content__$params = ($scope, later) => _text($scope["#text/0"], later);
const $for_content__$params = ($scope, post) => _text($scope["#text/0"], post?.title);
const $inputwideWidemain_content__for = /*@__PURE__*/ _for_of("#text/0", "<b> </b>", "D ", 0, $for_content__$params);
const $inputwideWidemain_content__input_posts = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_posts#1", "input_posts/7", ($scope) => $inputwideWidemain_content__for($scope, [$scope._.input_posts, "id"]), 0, "__tests__/template.marko/subscribers/input_posts#2", 0);
const $inputwideWidemain_content__setup = $inputwideWidemain_content__input_posts;
const $inputwideWidemain_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<!><!><!>", "b%", $inputwideWidemain_content__setup);
_content_closures_resume($inputwideWidemain_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputwideWidemain_content);
const $input_wide = ($scope, input_wide) => $dynamicTag($scope, input_wide ? wide_default : "main");
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<u> </u>", "D ");
const $await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
const $setup = $await_content;
const $input_later = $await_promise;
const $input = ($scope, input) => {
	$input_wide($scope, input.wide);
	$input_posts($scope, input.posts);
	$input_later($scope, input.later);
};
const $input_posts__closure = /*@__PURE__*/ _closure($inputwideWidemain_content__input_posts);
const $input_posts = /*@__PURE__*/ _const("input_posts", $input_posts__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
