// tags/pick.marko
const $a$1 = ($scope, a) => _text($scope.a, a);

// template.marko
const $if_content2__b = /*@__PURE__*/ _if_closure(2, 0, ($scope) => _text($scope.a, $scope._.i));
const $if_content2__setup = ($scope) => {
	$if_content2__b._($scope);
	$if_content2__q2_a._($scope);
};
const $if_content2__q2_a = /*@__PURE__*/ _if_closure(2, 0, ($scope) => _text($scope.b, String($scope._.k)));
const $if_content__obj_b = /*@__PURE__*/ _if_closure(5, 0, ($scope) => _text($scope.a, $scope._.k));
const $if_content__q3_a = /*@__PURE__*/ _if_closure(5, 0, ($scope) => _text($scope.b, String($scope._.r)));
const $Show_content__if = /*@__PURE__*/ _if(2, "<p><!> <!></p>", "D%c%", $if_content2__setup);
const $Show_content__show = /*@__PURE__*/ _closure_get(19, ($scope) => $Show_content__if($scope, $scope._.l ? 0 : 1), 0, "a1");
const $Show_content__q = ($scope, q1) => _text($scope.b, JSON.stringify(q1));
const $Show_content__tag_input = ($scope, $temp) => {
	$Show_content__r($scope, (({ a, ...r1 }) => r1)($temp));
	$Show_content__q($scope, (({ a, ...q1 }) => q1)($temp));
	$Show_content__q2($scope, (({ a, b, ...q2 }) => q2)($temp));
	$Show_content__b($scope, $temp.b);
};
const $Show_content__r = ($scope, r1) => _text($scope.a, String(r1.a));
const $Show_content__q2 = ($scope, q2) => $Show_content__q2_a($scope, q2?.a);
const $Show_content__q2_a = /*@__PURE__*/ _const(10, $if_content2__q2_a);
const $Show_content__b = /*@__PURE__*/ _const(8, $if_content2__b);
const $obj_a__OR__obj_b = ($scope) => $Show_content__tag_input($scope.e, {
	a: $scope.j,
	b: $scope.k
});
const $obj = /*@__PURE__*/ _let(8, ($scope) => {
	$rest($scope, (({ a, ...rest }) => rest)($scope.i));
	$others($scope, (({ a, ...others }) => others)($scope.i));
	$q($scope, (({ a, b, ...q3 }) => q3)($scope.i));
	$obj_a($scope, $scope.i.a);
	$obj_b($scope, $scope.i.b);
	$obj_a__OR__obj_b($scope);
});
const $rest = /*@__PURE__*/ _const(12, ($scope) => $again($scope, $scope.m.a));
const $again = /*@__PURE__*/ _const(13, ($scope) => _text($scope.b, String($scope.n)));
const $others = /*@__PURE__*/ _const(14, ($scope) => _text($scope.c, JSON.stringify($scope.o)));
const $q = /*@__PURE__*/ _const(16, ($scope) => $q3_a($scope, $scope.q?.a));
const $q3_a = /*@__PURE__*/ _const(17, $if_content__q3_a);
const $obj_a = /*@__PURE__*/ _const(9, ($scope) => {
	$a$1($scope.d, $scope.j);
	$a($scope, $scope.j);
});
const $a = ($scope) => _text($scope.a, $scope.j);
const $obj_b = /*@__PURE__*/ _const(10, $if_content__obj_b);
const $show = /*@__PURE__*/ _let(11, /* @__PURE__ */ _closure($Show_content__show));
const $setup__script = _script("a2", ($scope) => {
	_on($scope.g, "click", function() {
		$obj($scope, {
			a: $scope.j + 2,
			b: $scope.k + 2
		});
	});
	_on($scope.h, "click", function() {
		$show($scope, !$scope.l);
	});
});
