// template.marko
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
const $if_content2__setup = ($scope) => $load_Child_setup($scope, $scope.b, $scope.a);
const $catch_content2__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content2 = _content("b6", "<i> </i>", "D ", 0, $catch_content2__$params);
const $placeholder_content2 = _content("b5", "loading local");
const $if_content__setup = ($scope) => $load_Child_setup($scope, $scope.b, $scope.a);
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content("b4", "<em> </em>", "D ", 0, $catch_content__$params);
const $placeholder_content = _content("b3", "loading outer");
const $try_content3__if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%/&", $if_content2__setup);
const $try_content3__show = /*@__PURE__*/ _closure_get(4, ($scope) => $try_content3__if($scope, $scope._.d ? 0 : 1), 0, "b2");
const $try_content2__if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%/&", $if_content__setup);
const $try_content2__show = /*@__PURE__*/ _closure_get(4, ($scope) => $try_content2__if($scope, $scope._._.d ? 0 : 1), ($scope) => $scope._._, "b1");
const $show = /*@__PURE__*/ _let(3, /* @__PURE__ */ _closure($try_content2__show, $try_content3__show));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$show($scope, true);
}));

// child.marko
const $template = "<span>child</span>";
const $setup = ($_) => {};
throw new Error("load failed");

// v:child.marko.setup.js
const _ = [
	$template,
	"b",
	$setup
];
