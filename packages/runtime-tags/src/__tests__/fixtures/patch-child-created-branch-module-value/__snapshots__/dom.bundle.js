// lib.ts
const lib = { unit: "km" };

// tags/card.marko
const $Panel_content__walks = "b%c";
const $Panel_content__template = "<!><!><!>";
const $if_content3__unit__OR__label = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, $scope._.f + $scope._.e), "b0");
const $if_content3__unit = /*@__PURE__*/ _if_closure(0, 0, $if_content3__unit__OR__label, "b4");
const $if_content3__setup = ($scope) => {
	$if_content3__unit._($scope);
	$if_content3__label._($scope);
};
const $if_content3__label = /*@__PURE__*/ _if_closure(0, 0, $if_content3__unit__OR__label, "b5");
const $Panel_content__if = /*@__PURE__*/ _if(0, "<em> </em>", "D ", $if_content3__setup);
const $Panel_content__isOpen = ($scope, isOpen) => $Panel_content__if($scope, isOpen ? 0 : 1);
const $Panel_content__tag_input_unit = /*@__PURE__*/ _const(4, $if_content3__unit);
const $Panel_content__tag_input_label = /*@__PURE__*/ _const(5, $if_content3__label);
const $if_content2__input_label = /*@__PURE__*/ _if_closure(1, 0, ($scope) => _text($scope.a, $scope._.h), "b8");
const $if_content2__setup = $if_content2__input_label;
const $if_content__input_open = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $Panel_content__isOpen($scope.a, $scope._.g), "b6");
const $if_content__setup = ($scope) => {
	$if_content__input_open._($scope);
	$if_content__input_label._($scope);
	$Panel_content__tag_input_unit($scope.a, lib.unit);
};
const $if_content__input_label = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $Panel_content__tag_input_label($scope.a, $scope._.h), "b7");
const $if2 = /*@__PURE__*/ _if(1, "<b> </b>", "D ", $if_content2__setup);
const $open = /*@__PURE__*/ _fill_let("b10", 8, ($scope) => $if2($scope, $scope.i ? 0 : 1));
const $setup__script$1 = _script("b9", ($scope) => _on($scope.c, "click", function() {
	$open($scope, !$scope.i);
}));
const $if = /*@__PURE__*/ _if(0, /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Panel_content__template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Panel_content__walks), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);

// template.marko
const $shown = /*@__PURE__*/ _fill_let("a1", 7, ($scope) => $input_show($scope.a, $scope.h));
const $setup__script = _script("a0", ($scope) => _on($scope.c, "click", function() {
	$shown($scope, !$scope.h);
}));
