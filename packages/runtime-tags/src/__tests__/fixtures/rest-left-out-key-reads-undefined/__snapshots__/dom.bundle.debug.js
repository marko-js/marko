// tags/pick.marko
const $template$1 = "<p><!> <!> <!></p>";
const $walks$1 = "D%c%c%l";
const $setup$1 = ($_) => {};
const $a$1 = ($scope, a) => _text($scope["#text/0"], a);
const $r1_a2 = ($scope, r1_a) => _text($scope["#text/1"], String(r1_a));
const $r1_a = ($scope, r1_a) => {
	_text($scope["#text/2"], String(r1_a));
	$r1_a2($scope, r1_a);
};
const $input = ($scope, input) => {
	$r($scope, (({ a, ...r1 }) => r1)(input));
	$a$1($scope, input.a);
};
const $r = ($scope, r1) => $r1_a($scope, r1.a);
var pick_default = /*@__PURE__*/ _template("__tests__/tags/pick.marko", $template$1, $walks$1, 0, $input);

// template.marko
const $Show_content__walks = "D%c%l%c";
const $Show_content__template = "<p><!> <!></p><!><!>";
const $template = /*@__PURE__*/ ((_w0, _w1) => `<p><!> <!> <!></p>${_w0}${_w1}<!><button class=update>Update</button><button class=toggle>Toggle</button>`)($template$1, $Show_content__template);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `D%c%c%l/${_w0}&/${_w1}&%b b b`)($walks$1, $Show_content__walks);
const $if_content2__b = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => _text($scope["#text/0"], $scope._.b));
const $if_content2__setup = ($scope) => {
	$if_content2__b._($scope);
	$if_content2__q2_a._($scope);
};
const $if_content2__q2_a = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => _text($scope["#text/1"], String($scope._.q2_a)));
const $if_content__obj_b = /*@__PURE__*/ _if_closure("#text/5", 0, ($scope) => _text($scope["#text/0"], $scope._.obj_b));
const $if_content__setup = ($scope) => {
	$if_content__obj_b._($scope);
	$if_content__q3_a._($scope);
};
const $if_content__q3_a = /*@__PURE__*/ _if_closure("#text/5", 0, ($scope) => _text($scope["#text/1"], String($scope._.q3_a)));
const $Show_content__if = /*@__PURE__*/ _if("#text/2", "<p><!> <!></p>", "D%c%", $if_content2__setup);
const $Show_content__show = /*@__PURE__*/ _closure_get("show/19", ($scope) => $Show_content__if($scope, $scope._.show ? 0 : 1), 0, "__tests__/template.marko/subscribe/show#2");
const $Show_content__setup = $Show_content__show;
const $Show_content__q = ($scope, q1) => _text($scope["#text/1"], JSON.stringify(q1));
const $Show_content__tag_input = ($scope, $temp) => {
	$Show_content__r($scope, (({ a, ...r1 }) => r1)($temp));
	$Show_content__q($scope, (({ a, ...q1 }) => q1)($temp));
	$Show_content__q2($scope, (({ a, b, ...q2 }) => q2)($temp));
	$Show_content__b($scope, $temp.b);
};
const $Show_content__$params = ($scope, $params2) => $Show_content__tag_input($scope, $params2[0]);
const $Show_content__r = ($scope, r1) => _text($scope["#text/0"], String(r1.a));
const $Show_content__q2 = ($scope, q2) => $Show_content__q2_a($scope, q2?.a);
const $Show_content__q2_a = /*@__PURE__*/ _const("q2_a", $if_content2__q2_a);
const $Show_content__b = /*@__PURE__*/ _const("b", $if_content2__b);
const $obj_a__OR__obj_b = ($scope) => $Show_content__tag_input($scope["#childScope/4"], {
	a: $scope.obj_a,
	b: $scope.obj_b
});
const $obj = /*@__PURE__*/ _let("obj/8", ($scope) => {
	$rest($scope, (({ a, ...rest }) => rest)($scope.obj));
	$others($scope, (({ a, ...others }) => others)($scope.obj));
	$q($scope, (({ a, b, ...q3 }) => q3)($scope.obj));
	$obj_a($scope, $scope.obj.a);
	$obj_b($scope, $scope.obj.b);
	$obj_a__OR__obj_b($scope);
});
const $rest = /*@__PURE__*/ _const("rest", ($scope) => $again($scope, $scope.rest.a));
const $again = /*@__PURE__*/ _const("again", ($scope) => _text($scope["#text/1"], String($scope.again)));
const $others = /*@__PURE__*/ _const("others", ($scope) => _text($scope["#text/2"], JSON.stringify($scope.others)));
const $q = /*@__PURE__*/ _const("q3", ($scope) => $q3_a($scope, $scope.q3?.a));
const $q3_a = /*@__PURE__*/ _const("q3_a", $if_content__q3_a);
const $obj_a = /*@__PURE__*/ _const("obj_a", ($scope) => {
	$a$1($scope["#childScope/3"], $scope.obj_a);
	$a($scope, $scope.obj_a);
});
const $a = ($scope) => _text($scope["#text/0"], $scope.obj_a);
const $obj_b = /*@__PURE__*/ _const("obj_b", $if_content__obj_b);
const $show__closure = /*@__PURE__*/ _closure($Show_content__show);
const $show = /*@__PURE__*/ _let("show/11", $show__closure);
const $if = /*@__PURE__*/ _if("#text/5", "<p><!> <!></p>", "D%c%", $if_content__setup);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => {
	_on($scope["#button/6"], "click", function() {
		$obj($scope, {
			a: $scope.obj_a + 2,
			b: $scope.obj_b + 2
		});
	});
	_on($scope["#button/7"], "click", function() {
		$show($scope, !$scope.show);
	});
});
function $setup($scope) {
	$r1_a($scope["#childScope/3"]);
	$scope["#childScope/4"]._ = $scope;
	$Show_content__setup($scope["#childScope/4"]);
	$obj($scope, {
		a: 1,
		b: 2
	});
	$show($scope, true);
	$if($scope, true ? 0 : 1);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
