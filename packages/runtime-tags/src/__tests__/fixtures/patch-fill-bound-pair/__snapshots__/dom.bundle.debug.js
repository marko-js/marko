// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $if_content__fa__OR__fb = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.fa() + ":" + $scope._.fb()), "__tests__/template.marko_1_fa#0:6_fb#0:7/setup");
const $if_content__fa = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__fa__OR__fb, "__tests__/template.marko_1_fa#0:6/setup");
const $if_content__setup = ($scope) => {
	$if_content__fa._($scope);
	$if_content__fb._($scope);
};
const $if_content__fb = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__fa__OR__fb, "__tests__/template.marko_1_fb#0:7/setup");
const $fa2 = /*@__PURE__*/ _const("fa", $if_content__fa);
const $input_a = /*@__PURE__*/ _const("input_a", ($scope) => $fa2($scope, $fa($scope)));
const $fb2 = /*@__PURE__*/ _const("fb", $if_content__fb);
const $input_b = /*@__PURE__*/ _const("input_b", ($scope) => $fb2($scope, $fb($scope)));
const $if = /*@__PURE__*/ _if("#text/0", "<p> </p>", "D ", $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_open#8/fill", "open/8", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_a($scope, input.a);
	$input_b($scope, input.b);
};
const $fa = ($scope) => () => $scope.input_a;
const $fb = ($scope) => () => $scope.input_b;
_bind_resume("__tests__/template.marko_0/fa input_a", $fa);
_bind_resume("__tests__/template.marko_0/fb input_b", $fb);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
