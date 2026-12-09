// template.marko
const $template = "<!><!><button id=toggle>toggle</button><button id=pend>pend</button><button id=settle>settle</button>";
const $walks = "b%b b b b";
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $placeholder_content = _content_resume("__tests__/template.marko_3*content", "<i>loading</i>");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<b> </b>", "D ");
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $if_content__p = /*@__PURE__*/ _closure_get("p/15", ($scope) => $if_content__await_promise($scope, $scope._._.p), "__tests__/template.marko_2_p#0:8/subscribe", ($scope) => $scope._._);
const $if_content__setup = ($scope) => {
	$if_content__p($scope);
	$await_content($scope);
};
const $try_content__input_title__script = _script_patch("__tests__/template.marko_1_input_title#0:6 ^input_title", ($scope) => console.log("in try", $scope._.input_title));
const $try_content__input_title = /*@__PURE__*/ _closure_get("input_title/14", $try_content__input_title__script, "__tests__/template.marko_1_input_title#0:6/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_title($scope);
	$try_content__p($scope);
};
const $try_content__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $try_content__p = /*@__PURE__*/ _closure_get("p/15", ($scope) => $try_content__if($scope, $scope._.p ? 0 : 1), "__tests__/template.marko_1_p#0:8/subscribe");
const $pick__script = _script("__tests__/template.marko_0_pick#13", ($scope) => console.log("run", $scope.pick()));
const $pick = /*@__PURE__*/ _const("pick", $pick__script);
const $upper__OR__up__OR__low = /*@__PURE__*/ _or(12, ($scope) => $pick($scope, $scope.upper ? $scope.up : $scope.low), "__tests__/template.marko_0_upper#7_up#10_low#11/setup", 2);
const $upper = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_upper#7/fill", "upper/7", $upper__OR__up__OR__low);
const $p__closure = /*@__PURE__*/ _closure($try_content__p, $if_content__p);
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#8/fill", "p/8", $p__closure);
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#9/fill", "resolve/9");
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/1"], "click", function() {
		$upper($scope, !$scope.upper);
	});
	_on($scope["#button/2"], "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope["#button/3"], "click", function() {
		$scope.resolve("done");
	});
});
function $setup($scope) {
	$upper($scope, false);
	$p($scope, null);
	$resolve($scope);
	$try($scope);
	$setup__script($scope);
}
const $up2 = /*@__PURE__*/ _const("up", $upper__OR__up__OR__low);
const $low2 = /*@__PURE__*/ _const("low", $upper__OR__up__OR__low);
const $input_title__closure = /*@__PURE__*/ _closure($try_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => {
	$up2($scope, $up($scope));
	$low2($scope, $low($scope));
	$input_title__closure($scope);
});
const $input = ($scope, input) => $input_title($scope, input.title);
const $up = ($scope) => () => "U" + $scope.input_title;
const $low = ($scope) => () => "l" + $scope.input_title;
_bind_resume("__tests__/template.marko_0/up input_title", $up);
_bind_resume("__tests__/template.marko_0/low input_title", $low);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
