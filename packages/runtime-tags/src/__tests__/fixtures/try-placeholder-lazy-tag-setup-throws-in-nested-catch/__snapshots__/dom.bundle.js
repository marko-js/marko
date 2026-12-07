// template.marko
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
const $if_content__setup = ($scope) => $load_Child_setup($scope, $scope.b, $scope.a);
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content("b1", "<i>caught <!></i>", "Db%", 0, $catch_content__$params);
const $placeholder_content = _content("b2", "<em>loading</em>");
const $try_content2__if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%/&", $if_content__setup);
const $try_content2__show = /*@__PURE__*/ _closure_get(3, ($scope) => $try_content2__if($scope, $scope._._.c ? 0 : 1), ($scope) => $scope._._, "b0");
const $show = /*@__PURE__*/ _let(2, /* @__PURE__ */ _closure($try_content2__show));
const $setup__script = _script("b3", ($scope) => _on($scope.a, "click", function() {
	$show($scope, true);
}));

// child.marko
const $template = "<span class=child> </span>";
function fail() {
	throw new Error("setup failed");
}
const $message = ($scope, message) => _text($scope.a, message);
function $setup($scope) {
	$message($scope, fail());
}

// v:child.marko.setup.js
const _ = [
	$template,
	"D l",
	$setup
];
