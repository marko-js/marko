// tags/box.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_as__OR__rest = /*@__PURE__*/ _or_setup("__tests__/tags/box.marko/setup/as+rest#0", 5, ($scope) => $dynamicTag$1($scope, $scope.as || "section", ($_) => $scope.rest));
const $as = /*@__PURE__*/ _const("as", $input_as__OR__rest);
const $rest = /*@__PURE__*/ _const("rest", $input_as__OR__rest);
const $input$1 = ($scope, input) => {
	$rest($scope, (({ as, ...rest }) => rest)(input));
	$as($scope, input.as);
};
var box_default = /*@__PURE__*/ _template("__tests__/tags/box.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)("b%c");
const $for_content2__$params = ($scope, post) => _text($scope["#text/0"], post?.title);
const $for_content__$params = ($scope, post) => _text($scope["#text/0"], post?.title);
const $box_content__for = /*@__PURE__*/ _for_of("#text/0", "<b> </b>", "D ", 0, $for_content2__$params);
const $box_content__input_posts = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_posts#3", "input_posts/10", ($scope) => $box_content__for($scope, [$scope._.input_posts, "id"]), 0, "__tests__/template.marko/subscribers/input_posts#5", 1);
const $box_content__setup = $box_content__input_posts;
const $box_content = /*@__PURE__*/ _content("__tests__/template.marko/content#2", "<!><!><!>", "b%", $box_content__setup);
_content_closures_resume($box_content);
const $Posts_content__for = /*@__PURE__*/ _for_of("#text/0", "<p> </p>", "D ", 0, $for_content__$params);
const $Posts_content__input_posts = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_posts#1", "input_posts/10", ($scope) => $Posts_content__for($scope, [$scope._.input_posts, "id"]), 0, "__tests__/template.marko/subscribers/input_posts#5", 0);
const $Posts_content__setup = $Posts_content__input_posts;
const $Posts_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<!><!><!>", "b%", $Posts_content__setup);
_content_closures_resume($Posts_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_as__OR__input_posts_length__OR__Posts = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_as+input_posts_length+Posts#4", 9, ($scope) => $dynamicTag($scope, $scope.input_as || "div", ($_) => ({ content: $scope.input_posts_length > 1 && $scope.Posts })), 2);
const $Posts = /*@__PURE__*/ _const("Posts", $input_as__OR__input_posts_length__OR__Posts);
function $setup($scope) {
	$Posts($scope, { content: $Posts_content($scope) });
}
const $input_as = /*@__PURE__*/ _const("input_as", ($scope) => {
	$as($scope["#childScope/1"], $scope.input_as);
	$input_as__OR__input_posts_length__OR__Posts($scope);
});
const $input_posts_length = /*@__PURE__*/ _const("input_posts_length", $input_as__OR__input_posts_length__OR__Posts);
const $input_title = ($scope, input_title) => $rest($scope["#childScope/1"], {
	class: input_title,
	content: $box_content($scope)
});
const $input = ($scope, input) => {
	$input_posts($scope, input.posts);
	$input_as($scope, input.as);
	$input_title($scope, input.title);
};
const $input_posts__closure = /*@__PURE__*/ _closure($Posts_content__input_posts, $box_content__input_posts);
const $input_posts = /*@__PURE__*/ _const("input_posts", ($scope) => {
	$input_posts_length($scope, $scope.input_posts?.length);
	$input_posts__closure($scope);
});
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
