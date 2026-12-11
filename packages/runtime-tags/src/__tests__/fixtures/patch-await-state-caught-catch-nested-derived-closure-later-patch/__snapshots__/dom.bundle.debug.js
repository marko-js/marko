// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><button class=settle2>settle inner</button><!><!>";
const $walks = " b b b%c";
function boom(msg) {
	throw new Error(msg);
}
const $catch_content2 = _content_resume("__tests__/template.marko_6*content", "caught");
const $await_content2__v__script = _script_patch("__tests__/template.marko_5_v#2:6 ^v", ($scope) => {
	globalThis.innerRuns = (globalThis.innerRuns || 0) + 1;
	console.log("inner effect", $scope._.v);
});
const $await_content2__v = /*@__PURE__*/ _closure_get("v/17", ($scope) => {
	_text($scope["#text/0"], $scope._.v);
	$await_content2__v__script($scope);
}, "__tests__/template.marko_5_v#2:6/subscribe");
const $await_content2__setup = $await_content2__v;
const $await_content2__$params = ($scope, y) => _text($scope["#text/1"], y);
const $try_content2__v__script = _script_patch("__tests__/template.marko_4_v#2:6 ^v", ($scope) => {
	globalThis.tryRuns = (globalThis.tryRuns || 0) + 1;
	console.log("try effect", $scope._.v);
});
const $try_content2__v = /*@__PURE__*/ _closure_get("v/17", ($scope) => {
	_text($scope["#text/0"], $scope._.v);
	$try_content2__v__script($scope);
}, "__tests__/template.marko_4_v#2:6/subscribe");
const $try_content2__setup = $try_content2__v;
const $try_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/14", ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom("x") : "ok"), "__tests__/template.marko_3_input_fail#0:8/subscribe");
const $try_content__setup = $try_content__input_fail;
const $await_content__v__closure = /*@__PURE__*/ _closure($try_content2__v, $await_content2__v);
const $await_content__v = /*@__PURE__*/ _const("v", ($scope) => {
	_text($scope["#text/0"], $scope.v);
	$await_content__v__closure($scope);
});
const $await_content__input_label = /*@__PURE__*/ _closure_get("input_label/13", ($scope) => $await_content__v($scope, $scope._._.input_label + "?"), "__tests__/template.marko_2_input_label#0:7/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_label#7/subscribers", 0);
const $await_content__try = /*@__PURE__*/ _try("#text/2", "<u> </u>", "D ", $try_content2__setup, 0, $catch_content2);
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__p($scope);
	$await_content2($scope);
	$await_content__try($scope);
};
const $await_content2 = /*@__PURE__*/ _await_content("#text/3", "<b><!>:<!></b>", "D%c%", $await_content2__setup);
const $await_content__await_promise = /*@__PURE__*/ _await_promise("#text/3", $await_content2__$params);
const $await_content__p = /*@__PURE__*/ _closure_get("p2/16", ($scope) => $await_content__await_promise($scope, $scope._._.p2), "__tests__/template.marko_2_p2#0:10/subscribe", ($scope) => $scope._._);
const $await_content__$params = ($scope, x) => _text($scope["#text/1"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<i><!>:<!></i><!><!><!>", "D%c%l%b%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get("p/15", ($scope) => $catch_content__await_promise($scope, $scope._.p), "__tests__/template.marko_1_p#0:9/subscribe");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content_resume("__tests__/template.marko_1*content", "<!><!><!>", "b%", $catch_content__setup);
const $p__closure = /*@__PURE__*/ _closure($catch_content__p);
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#9/fill", "p/9", $p__closure);
const $p2__closure = /*@__PURE__*/ _closure($await_content__p);
const $p2 = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p2#10/fill", "p2/10", $p2__closure);
const $input_promise = ($scope, input_promise) => {
	$p($scope, input_promise);
	$p2($scope, input_promise);
};
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#11/fill", "resolve/11", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve));
const $resolve2 = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve2#12/fill", "resolve2/12", ($scope) => _attr($scope["#button/2"], "disabled", !$scope.resolve2));
const $try = /*@__PURE__*/ _try("#text/3", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
		$p2($scope, new Promise((r) => {
			$resolve2($scope, r);
		}));
	});
	_on($scope["#button/1"], "click", function() {
		$scope.resolve("settled");
	});
	_on($scope["#button/2"], "click", function() {
		$scope.resolve2("inner");
	});
});
function $setup($scope) {
	$resolve($scope);
	$resolve2($scope);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_label($scope, input.label);
	$input_fail($scope, input.fail);
};
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
