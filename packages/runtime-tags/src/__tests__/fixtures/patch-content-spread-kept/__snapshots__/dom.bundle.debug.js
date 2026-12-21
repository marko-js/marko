// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_mode($scope["#childScope/0"], true);
}
const $input_b = ($scope, input_b) => $input_b$1($scope["#childScope/0"], input_b);
const $input = ($scope, input) => $input_b($scope, input.b);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/frag-host.marko
const $template = "<section></section>";
const $walks = " b";
const $one_content__input_mode = /*@__PURE__*/ _closure_get_setup("__tests__/tags/frag-host.marko/subscribe/input_mode#2", "input_mode/8", ($scope) => _text($scope["#text/0"], $scope._.input_mode ? "x" : "y"), 0, "__tests__/tags/frag-host.marko/subscribers/input_mode#5", 0);
const $one_content__setup = ($scope) => {
	$one_content__input_mode($scope);
	$one_content__input_b($scope);
};
const $one_content__input_b = /*@__PURE__*/ _closure_get_setup("__tests__/tags/frag-host.marko/subscribe/input_b#3", "input_b/9", ($scope) => _text($scope["#text/1"], $scope._.input_b), 0, "__tests__/tags/frag-host.marko/subscribers/input_b#6", 0);
const $one_content = _content_resume("__tests__/tags/frag-host.marko/content#1", "<em><!> <!></em>", "D%c%", $one_content__setup);
const $attrs__script = _script("__tests__/tags/frag-host.marko/effect/attrs#0", ($scope) => _attrs_script($scope, "#section/0"));
const $attrs = /*@__PURE__*/ _const("attrs", ($scope) => {
	_attrs_content($scope, "#section/0", $scope.attrs);
	$attrs__script($scope);
});
const $input_mode__OR__one = /*@__PURE__*/ _or_setup("__tests__/tags/frag-host.marko/setup/input_mode+one#4", 6, ($scope) => $attrs($scope, { content: $scope.input_mode ? $scope.one : null }));
const $one = /*@__PURE__*/ _const("one", $input_mode__OR__one);
function $setup($scope) {
	$one($scope, { content: $one_content($scope) });
}
const $input_mode__closure = /*@__PURE__*/ _closure($one_content__input_mode);
const $input_mode = /*@__PURE__*/ _const("input_mode", ($scope) => {
	$input_mode__OR__one($scope);
	$input_mode__closure($scope);
});
const $input = ($scope, input) => {
	$input_mode($scope, input.mode);
	$input_b($scope, input.b);
};
const $input_b__closure = /*@__PURE__*/ _closure($one_content__input_b);
const $input_b = /*@__PURE__*/ _const("input_b", $input_b__closure);
var frag_host_default = /*@__PURE__*/ _template("__tests__/tags/frag-host.marko", $template, " b", $setup, $input);
