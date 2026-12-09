// child.marko
const $template = "<button class=go> </button>";
const $walks = " D l";
const $pattern2 = _action_resume(_let("$pattern/2", ($scope) => {
	$go($scope, $scope.$pattern[0]);
	$pending($scope, $scope.$pattern[1]);
}), 0, 1, "__tests__/child.marko_0_$pattern#2/action");
const $go__script = _script("__tests__/child.marko_0_go#3", ($scope) => _on($scope["#button/0"], "click", $scope.go));
const $go = /*@__PURE__*/ _const("go", $go__script);
const $pending = /*@__PURE__*/ _const("pending", ($scope) => _text($scope["#text/1"], $scope.pending ? "pending" : "idle"));
const $setup = $pattern2;
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, $walks, $setup);

// template.marko
const $template = "<button class=open>open</button><a href=/next>next</a><p> </p><!><!>";
const $walks = " b bD l%c";
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
const $if_content__setup = ($scope) => $load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
const $if = /*@__PURE__*/ _if("#text/3", "<!><!><!>", "b%/&", $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_open#7/fill", "open/7", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$open($scope, true);
	});
	_on($scope["#a/1"], "click", function() {
		$status($scope, "loading");
	});
});
function $setup($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $status = /*@__PURE__*/ _fill_draft("__tests__/template.marko_0_status#8/fill", "status/8", ($scope) => _text($scope["#text/2"], $scope.status));
const $input_status = $status;
const $input = ($scope, input) => $input_status($scope, input.status);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// v:child.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
