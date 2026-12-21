// tags/toggle.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _register("d2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e)));
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_content);
const $open = /*@__PURE__*/ _fill("d1", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("d0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));
function $setup($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_content($scope, input.content);
const $input_content = /*@__PURE__*/ _const(4, $if_content__input_content);
var toggle_default = /*@__PURE__*/ _template("d", $template, $walks, $setup, $input);

// tags/v:toggle.marko.register-default.js
_resumed.d = toggle_default;

// template.marko
const $mid_content__input_label = /*@__PURE__*/ _closure_get_setup("a1", 4, ($scope) => _text($scope.a, $scope._.d), 0, "a2", 0);
const $mid_content = /*@__PURE__*/ _content$1("a0", "<b> </b>", "D ", $mid_content__input_label);
_content_closures_resume($mid_content);
