// tags/wide.marko
const $template$2 = "<main class=wide><!></main>";
const $walks$2 = "D%l";
const $setup$2 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag$1;
const $input$2 = ($scope, input) => $input_content($scope, input.content);
var wide_default = /*@__PURE__*/ _template("__tests__/tags/wide.marko", $template$2, "D%l", 0, $input$2);

// tags/badge.marko
const $template$1 = "<i> </i>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $input_user_name$1 = ($scope, input_user_name) => _text($scope["#text/0"], input_user_name);
const $input$1 = ($scope, input) => $input_user$1($scope, input.user);
const $input_user$1 = ($scope, input_user) => $input_user_name$1($scope, input_user?.name);
var badge_default = /*@__PURE__*/ _template("__tests__/tags/badge.marko", $template$1, "D l", 0, $input$1);

// template.marko
const $template = "<!><!><button> </button>";
const $walks = "b%b D l";
const $inputwideWidemain_content__input_user = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_user#3", "input_user/19", ($scope) => $input_user$1($scope["#childScope/0"], $scope._.input_user), 0, "__tests__/template.marko/subscribers/input_user#7", 0);
const $inputwideWidemain_content__setup = ($scope) => {
	$inputwideWidemain_content__input_user($scope);
	$inputwideWidemain_content__input_owner($scope);
	$inputwideWidemain_content__input_editor($scope);
	$inputwideWidemain_content__input_author($scope);
};
const $inputwideWidemain_content__input_owner = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_owner#4", "input_owner/20", ($scope) => $input_user$1($scope["#childScope/1"], $scope._.input_owner), 0, "__tests__/template.marko/subscribers/input_owner#8", 0);
const $inputwideWidemain_content__input_editor = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_editor#5", "input_editor/21", ($scope) => $input_user$1($scope["#childScope/2"], $scope._.input_editor), 0, "__tests__/template.marko/subscribers/input_editor#9", 0);
const $inputwideWidemain_content__input_author = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_author#6", "input_author/22", ($scope) => $input_user$1($scope["#childScope/3"], $scope._.input_author), 0, "__tests__/template.marko/subscribers/input_author#10", 0);
const $inputwideWidemain_content = /*@__PURE__*/ _content("__tests__/template.marko/content#2", /*@__PURE__*/ ((_w0, _w1, _w2, _w3) => `${_w0}${_w1}${_w2}${_w3}`)($template$1, $template$1, $template$1, $template$1), /*@__PURE__*/ ((_w0, _w1, _w2, _w3) => `/${_w0}&/${_w1}&/${_w2}&/${_w3}&`)("D l", "D l", "D l", "D l"), $inputwideWidemain_content__setup);
_content_closures_resume($inputwideWidemain_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputwideWidemain_content);
const $input_wide = ($scope, input_wide) => $dynamicTag($scope, input_wide ? wide_default : "main");
const $owner = ($scope, owner) => $owner_name($scope, owner?.name);
const $owner_name = /*@__PURE__*/ _const("owner_name");
const $input_owner__closure = /*@__PURE__*/ _closure($inputwideWidemain_content__input_owner);
const $input_owner = /*@__PURE__*/ _const("input_owner", ($scope) => {
	$owner($scope, $scope.input_owner);
	$input_owner__closure($scope);
});
const $pattern2 = ($scope, $pattern) => $editor($scope, $pattern.name);
const $editor = /*@__PURE__*/ _const("editor");
const $input_editor__closure = /*@__PURE__*/ _closure($inputwideWidemain_content__input_editor);
const $input_editor = /*@__PURE__*/ _const("input_editor", ($scope) => {
	$pattern2($scope, $scope.input_editor);
	$input_editor__closure($scope);
});
const $author = ($scope, author) => $author_name($scope, author?.name);
const $readAuthor2 = /*@__PURE__*/ _const("readAuthor");
const $author_name = /*@__PURE__*/ _const("author_name", ($scope) => $readAuthor2($scope, $readAuthor($scope)));
const $input_author__closure = /*@__PURE__*/ _closure($inputwideWidemain_content__input_author);
const $input_author = /*@__PURE__*/ _const("input_author", ($scope) => {
	$author($scope, $scope.input_author);
	$input_author__closure($scope);
});
const $shown = _let("shown/18", ($scope) => _text($scope["#text/2"], $scope.shown));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	$shown($scope, $scope.input_user_name + $scope.owner_name + $scope.editor + $scope.readAuthor());
}));
function $setup($scope) {
	$shown($scope, "");
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_wide($scope, input.wide);
	$input_user($scope, input.user);
	$input_owner($scope, input.owner);
	$input_editor($scope, input.editor);
	$input_author($scope, input.author);
};
const $input_user__closure = /*@__PURE__*/ _closure($inputwideWidemain_content__input_user);
const $input_user = /*@__PURE__*/ _const("input_user", ($scope) => {
	$input_user_name($scope, $scope.input_user?.name);
	$input_user__closure($scope);
});
const $input_user_name = /*@__PURE__*/ _const("input_user_name");
const $readAuthor = ($scope) => function() {
	return $scope.author_name;
};
_resumed[_filled_id("__tests__/template.marko/fn/$readAuthor#0 author_name")] = $readAuthor;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
