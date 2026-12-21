// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = ($_) => {};
const $for_content__$params = ($scope, post) => _text($scope["#text/0"], post?.title);
const $box_content__for = /*@__PURE__*/ _for_of("#text/0", "<b> </b>", "D ", 0, $for_content__$params);
const $box_content__input_posts = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_posts#1", "input_posts/5", ($scope) => $box_content__for($scope, [$scope._.input_posts, "id"]), 0, "__tests__/template.marko/subscribers/input_posts#2", 0);
const $box_content__setup = $box_content__input_posts;
const $box_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<!><!><!>", "b%", $box_content__setup);
const $input_title = ($scope, input_title) => $input$1($scope["#childScope/0"], {
	class: input_title,
	content: $box_content($scope)
});
const $input = ($scope, input) => {
	$input_title($scope, input.title);
	$input_posts($scope, input.posts);
};
const $input_posts__closure = /*@__PURE__*/ _closure($box_content__input_posts);
const $input_posts = /*@__PURE__*/ _const("input_posts", $input_posts__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);

// tags/box.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input = ($scope, input) => $dynamicTag($scope, input.as || "div", ($_) => input);
var box_default = /*@__PURE__*/ _template("__tests__/tags/box.marko", $template, "b%c", 0, $input);
