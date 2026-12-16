// template.marko
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Child_tag_input_status = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_status.mjs"), "_a");
const $if_content__input_status = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $load_Child_tag_input_status($scope.b, $scope._.e), "b0");
const $if_content__setup = ($scope) => {
	$if_content__input_status._($scope);
	$load_Child_setup($scope, $scope.b, $scope.a);
};
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%/&", $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("b2", 5, ($scope) => $if($scope, $scope.f ? 0 : 1));
const $setup__script = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$open($scope, true);
}));

// child.marko
var child_exports = /* @__PURE__ */ __exportAll({});
const $template = "<a href=/next>next</a><p> </p>";
const $walks = " bD l";
const $status = /*@__PURE__*/ _fill_draft("a1", 5, ($scope) => _text($scope.b, $scope.f));
const $input_status = $status;
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$status($scope, "loading");
}));
const $setup = $setup__script;

// v:child.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
