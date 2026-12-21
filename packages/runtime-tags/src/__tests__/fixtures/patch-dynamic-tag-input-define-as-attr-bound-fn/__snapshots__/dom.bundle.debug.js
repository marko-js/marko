// template.marko
const $template = "<!><!><p> </p>";
const $walks = "b%bD l";
const $Show_content__fn__script = _script_patch(_filled_id("__tests__/template.marko/effect/fn#2 fn"), ($scope) => _on($scope["#button/0"], "click", $scope.fn));
const $Show_content__fn = /*@__PURE__*/ _const("fn", $Show_content__fn__script);
const $Show_content__$params = ($scope, $params2) => $Show_content__fn($scope, $params2[0].fn);
const $Show_content = _content_resume("__tests__/template.marko/content#1", "<button>call</button>", " ", 0, $Show_content__$params);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_tag__OR__input_title__OR__Show = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_tag+input_title+Show#3", 7, ($scope) => $dynamicTag($scope, $scope.input_tag, ($_) => ({
	view: $scope.Show,
	fn: $fn($scope)
})), 2);
const $Show = /*@__PURE__*/ _const("Show", $input_tag__OR__input_title__OR__Show);
function $setup($scope) {
	$Show($scope, { content: $Show_content($scope) });
}
const $input_tag = /*@__PURE__*/ _const("input_tag", $input_tag__OR__input_title__OR__Show);
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => {
	_text($scope["#text/1"], $scope.input_title);
	$input_tag__OR__input_title__OR__Show($scope);
});
const $input = ($scope, input) => {
	$input_tag($scope, input.tag);
	$input_title($scope, input.title);
};
const $fn = ($scope) => () => {
	document.title = $scope.input_title;
};
_resumed[_filled_id("__tests__/template.marko/fn/$fn#0 input_title")] = $fn;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
