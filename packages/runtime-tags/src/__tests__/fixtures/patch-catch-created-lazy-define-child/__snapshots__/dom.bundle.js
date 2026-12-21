// template.marko
const $Lazy_content__walks = "b%/&c";
const $Lazy_content__template = "<!><!><!>";
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Child_tag_input_label = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_label.mjs"), "_a");
const $catch_content__setup = ($scope) => {
	$scope.b._ = $scope._;
	$Lazy_content__setup($scope.b);
};
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("b3", /*@__PURE__*/ ((_w0) => `<b> </b>${_w0}<!>`)($Lazy_content__template), /*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)($Lazy_content__walks), $catch_content__setup, $catch_content__$params);
const $Lazy_content__input_label = /*@__PURE__*/ _closure_get_setup("b1", 5, ($scope) => $load_Child_tag_input_label($scope.b, $scope._.d), 0, "b4", 0);
const $Lazy_content__setup = ($scope) => {
	$Lazy_content__input_label($scope);
	$load_Child_setup($scope, $scope.b, $scope.a);
};

// child.marko
var child_exports = /* @__PURE__ */ __exportAll({});
const $template = "<button><!>:<!></button>";
const $walks = " D%c%l";
const $count = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => _text($scope.c, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.g + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $input_label = ($scope, input_label) => _text($scope.b, input_label);

// v:child.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
