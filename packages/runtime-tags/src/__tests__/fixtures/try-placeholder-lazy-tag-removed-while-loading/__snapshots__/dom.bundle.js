// template.marko
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
const $if_content__setup = ($scope) => $load_Child_setup($scope, $scope.b, $scope.a);
const $placeholder_content = _content("b1", "<em>loading</em>");
const $try_content__if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%/&", $if_content__setup);
const $try_content__show = /*@__PURE__*/ _closure_get(3, ($scope) => $try_content__if($scope, $scope._.c ? 0 : 1), 0, "b0");
const $show = /*@__PURE__*/ _let(2, /* @__PURE__ */ _closure($try_content__show));
const $setup__script = _script("b2", ($scope) => _on($scope.a, "click", function() {
	$show($scope, !$scope.c);
}));

// child.marko
const $template = "<span class=child>child</span>";
const $setup = ($_) => {};

// v:child.marko.setup.js
const _ = [
	$template,
	"b",
	$setup
];
