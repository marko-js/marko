// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
function lookup(value) {
	if (!value) throw new Error("missing");
	return "from-server-" + value;
}
const $catch_content__$params = ($scope, e) => _text($scope["#text/0"], e?.message);
const $catch_content = _content_resume("__tests__/template.marko_2*content", "<p> </p>", "D ", 0, $catch_content__$params);
const $try_content__input_value = /*@__PURE__*/ _closure_get("input_value/7", ($scope) => _text($scope["#text/0"], lookup($scope._.input_value)), "__tests__/template.marko_1_input_value#0:5/subscribe");
const $try_content__setup = $try_content__input_value;
const $count = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_count#6/fill", "count/6", ($scope) => _text($scope["#text/1"], $scope.count));
const $try = /*@__PURE__*/ _try("#text/2", "<article data-origin=from-shell><strong> </strong></article>", "E ", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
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
