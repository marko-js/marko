// template.marko
const $template = "<div><button id=outer></button><!> hello</div>";
const $walks = "D b%l";
const $if_content2__count = /*@__PURE__*/ _closure_get("count/6", ($scope) => _text($scope["#text/1"], $scope._._.count), ($scope) => $scope._._, "__tests__/template.marko/subscribe/count#3");
const $if_content2__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope._._, +$scope._._.count + 1);
}));
const $if_content2__setup = ($scope) => {
	$if_content2__count($scope);
	$if_content2__setup__script($scope);
};
const $if_content__if = /*@__PURE__*/ _if("#text/1", "<button id=count> </button>", " D ", $if_content2__setup);
const $if_content__inner = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__if($scope, $scope._.inner ? 0 : 1));
const $if_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$inner($scope._, !$scope._.inner);
}));
const $if_content__setup = ($scope) => {
	$if_content__inner._($scope);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/1", "<button id=inner></button><!><!>", " b%", $if_content__setup);
const $outer = /*@__PURE__*/ _let("outer/2", ($scope) => $if($scope, $scope.outer ? 0 : 1));
const $inner = /*@__PURE__*/ _let("inner/3", $if_content__inner);
const $count__closure = /*@__PURE__*/ _closure($if_content2__count);
const $count = /*@__PURE__*/ _let("count/4", $count__closure);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$outer($scope, !$scope.outer);
}));
function $setup($scope) {
	$outer($scope, true);
	$inner($scope, true);
	$count($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
