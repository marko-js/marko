// template.marko
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
const $if_content__setup = ($scope) => $load_Child_setup($scope, $scope.b, $scope.a);
const $catch_content = _content$1("b4", "<b>caught</b>");
const $placeholder_content = _content$1("b3", "<i>loading</i>");
const $try_content__if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%/&", $if_content__setup);
const $try_content__open = /*@__PURE__*/ _closure_get_setup("b2", 7, ($scope) => $try_content__if($scope, $scope._.f ? 0 : 1));
const $open = /*@__PURE__*/ _fill("b5", /*@__PURE__*/ _let(5, /* @__PURE__ */ _closure($try_content__open)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, true);
}));

// child.marko
const $template = "<em>child</em>";
const $setup = ($_) => {};

// v:child.marko.setup.js
const _ = [
	$template,
	"b",
	$setup
];
