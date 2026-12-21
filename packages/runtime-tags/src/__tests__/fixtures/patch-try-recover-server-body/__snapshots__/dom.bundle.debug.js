// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
function lookup(value) {
	if (!value) throw new Error("missing");
	return "from-server-" + value;
}
const $catch_content__$params = ($scope, e) => _text($scope["#text/0"], e?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#2", "<p> </p>", "D ", 0, $catch_content__$params);
const $try_content__input_value = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_value#1", "input_value/7", ($scope) => _text($scope["#text/0"], lookup($scope._.input_value)));
const $try_content__setup = $try_content__input_value;
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#3", /*@__PURE__*/ _fill_let("count/6", ($scope) => _text($scope["#text/1"], $scope.count)));
const $try = /*@__PURE__*/ _try("#text/2", "<article data-origin=from-shell><strong> </strong></article>", "E ", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_value($scope, input.value);
const $input_value__closure = /*@__PURE__*/ _closure($try_content__input_value);
const $input_value = /*@__PURE__*/ _const("input_value", $input_value__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
