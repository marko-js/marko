// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $if_content__x = /*@__PURE__*/ _register("__tests__/template.marko/setup/x#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/1"], $scope._.x)));
const $if_content__setup = ($scope) => {
	$if_content__x._($scope);
	$if_content__Y._($scope);
	_text($scope["#text/0"], $scope._["#LoopKey"]);
};
const $if_content__Y = /*@__PURE__*/ _register("__tests__/template.marko/setup/Y#5", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/2"], $scope._.Y)));
const $for_content__if = /*@__PURE__*/ _if("#text/0", "<i><!> <!></i><b> </b>", "D%c%lD ", $if_content__setup);
const $for_content__on = /*@__PURE__*/ _for_closure("#text/0", ($scope) => $for_content__if($scope, $scope._.on ? 0 : 1), 5);
const $for_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$for_content__flip($scope, false);
}));
const $for_content__setup = ($scope) => {
	$for_content__on._($scope);
	$for_content__setup__script($scope);
};
const $for_content__Y = /*@__PURE__*/ _const("Y", $if_content__Y);
const $for_content__x__OR__n = /*@__PURE__*/ _or(9, ($scope) => $for_content__Y($scope, $scope.x + $scope.flip));
const $for_content__x = /*@__PURE__*/ _const("x", ($scope) => {
	$for_content__x__OR__n($scope);
	$if_content__x($scope);
});
const $for_content__flip = /*@__PURE__*/ _fill("__tests__/template.marko/fill/flip#2", /*@__PURE__*/ _fill_let("flip/6", ($scope) => {
	$for_content__x($scope, $scope.flip ? "X" : "x");
	$for_content__x__OR__n($scope);
}));
const $for_content__$params = ($scope, item) => $for_content__flip($scope, item?.start);
const $on = /*@__PURE__*/ _const("on");
function $setup($scope) {
	$on($scope, true);
}
const $for = /*@__PURE__*/ _for_of("#text/0", "<!><!><button>flip</button>", "b%b ", $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items, "id"]);
const $input = ($scope, input) => $input_items($scope, input.items);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
