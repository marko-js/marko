// template.marko
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Fail_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:fail.marko.setup.mjs"));
const $await_content2__count = /*@__PURE__*/ _let(6, ($scope) => _text($scope.d, $scope.g));
const $await_content2__text = /*@__PURE__*/ _let(7, ($scope) => _attr_input_value($scope, "a", $scope.h, $valueChange2($scope)));
const $await_content2__setup__script = _script("c9", ($scope) => {
	_attr_input_value_script($scope, "a");
	_on($scope.b, "click", function() {
		$await_content2__count($scope, +$scope.g + 1);
	});
});
const $if_content2__setup = ($scope) => $load_Fail_setup($scope, $scope.b, $scope.a);
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content("c8", "<em> </em>", "D ", 0, $catch_content__$params);
const $placeholder_content2 = _content("c7", "loading");
const $await_content__count = /*@__PURE__*/ _let(6, ($scope) => _text($scope.d, $scope.g));
const $await_content__text = /*@__PURE__*/ _let(7, ($scope) => _attr_input_value($scope, "a", $scope.h, $valueChange($scope)));
const $await_content__setup__script = _script("c6", ($scope) => {
	_attr_input_value_script($scope, "a");
	_on($scope.b, "click", function() {
		$await_content__count($scope, +$scope.g + 1);
	});
});
const $if_content__setup = ($scope) => $load_Child_setup($scope, $scope.b, $scope.a);
const $placeholder_content = _content("c5", "loading");
const $try_content3__if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%/&", $if_content2__setup);
const $try_content3__show = /*@__PURE__*/ _closure_get(3, ($scope) => $try_content3__if($scope, $scope._._.c ? 0 : 1), ($scope) => $scope._._, "c4");
const $try_content__if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%/&", $if_content__setup);
const $try_content__show = /*@__PURE__*/ _closure_get(3, ($scope) => $try_content__if($scope, $scope._.c ? 0 : 1), 0, "c3");
const $show = /*@__PURE__*/ _let(2, /* @__PURE__ */ _closure($try_content__show, $try_content3__show));
const $setup__script = _script("c2", ($scope) => requestAnimationFrame(() => {
	$show($scope, true);
}));
const $valueChange2 = ($scope) => function(next) {
	if (next.length < 5) $await_content2__text($scope, next);
};
const $valueChange = ($scope) => function(next) {
	if (next.length < 5) $await_content__text($scope, next);
};
_resumed.c1 = $valueChange2;
_resumed.c0 = $valueChange;

// fail.marko
const $template = "<span>child</span>";
const $setup = ($_) => {};
throw new Error("load failed");

// child.marko
const $template = "<span>loaded</span>";
const $setup = ($_) => {};

// v:child.marko.setup.js
const _ = [
	$template,
	"b",
	$setup
];

// v:fail.marko.setup.js
const _ = [
	$template,
	"b",
	$setup
];
