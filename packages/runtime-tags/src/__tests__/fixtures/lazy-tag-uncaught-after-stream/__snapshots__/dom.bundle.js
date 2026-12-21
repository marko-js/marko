// template.marko
let $load_Fail_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:fail.marko.setup.mjs"));
const $await_content__count = /*@__PURE__*/ _let(5, ($scope) => _text($scope.c, $scope.f));
const $await_content__setup__script = _script("b3", ($scope) => _on($scope.a, "click", function() {
	$await_content__count($scope, +$scope.f + 1);
}));
const $if_content__setup = ($scope) => $load_Fail_setup($scope, $scope.b, $scope.a);
const $placeholder_content = _content("b2", "loading");
const $try_content__if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%/&", $if_content__setup);
const $try_content__show = /*@__PURE__*/ _closure_get(2, ($scope) => $try_content__if($scope, $scope._.b ? 0 : 1), 0, "b1");
const $show = /*@__PURE__*/ _let(1, /* @__PURE__ */ _closure($try_content__show));
const $setup__script = _script("b0", ($scope) => requestAnimationFrame(() => {
	$show($scope, true);
}));

// fail.marko
const $template = "<span>child</span>";
const $setup = ($_) => {};
throw new Error("load failed");

// v:fail.marko.setup.js
const _ = [
	$template,
	"b",
	$setup
];
