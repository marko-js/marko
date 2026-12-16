// tags/counter.marko
const $template = "<button> </button>";
const $walks = " D l";
const $shared_content__count = /*@__PURE__*/ _let("count/0", ($scope) => _return($scope, $scope.count));
const $shared_content__setup = ($scope) => {
	_return_change($scope, $valueChange($scope));
	$shared_content__count($scope, 0);
};
const $shared = /*@__PURE__*/ _shared("#shared/2", "__tests__/tags/counter.marko_0_count#4/var", ($_) => $count, 0, 0, $shared_content__setup);
const $count = _shared_var_resume("__tests__/tags/counter.marko_0_count#4/var", /*@__PURE__*/ _const("count", ($scope) => _text($scope["#text/1"], $scope.count)), "#shared/2");
const $setup__script = _script("__tests__/tags/counter.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	_var_change($scope["BranchScopes:#shared/2"], +$scope.count + 1, "count");
}));
function $setup($scope) {
	$shared($scope);
	$setup__script($scope);
}
const $valueChange = ($scope) => function(next) {
	$shared_content__count($scope, next);
};
_resumed["__tests__/tags/counter.marko_1/valueChange"] = $valueChange;
var counter_default = /*@__PURE__*/ _template("__tests__/tags/counter.marko", $template, $walks, $setup);

// dialog.marko
const $template = /*@__PURE__*/ ((_w0) => `<section>${_w0}</section>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)($walks$1);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
var dialog_default = /*@__PURE__*/ _template("__tests__/dialog.marko", $template, $walks, $setup);

// footer.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
var footer_default = /*@__PURE__*/ _template("__tests__/footer.marko", $template, $walks, $setup);

// template.marko
const $template = "<button id=open>open</button><!><!><!>";
const $walks = " b%b%/&c";
const $load_Footer_trigger = /*@__PURE__*/ _load_trigger("ready:__tests__/footer.marko", /*@__PURE__*/ _load_visible_trigger("body"));
const $load_Dialog_trigger = /*@__PURE__*/ _load_trigger("ready:__tests__/dialog.marko", /*@__PURE__*/ _load_idle_trigger());
let $load_Dialog_setup = /*@__PURE__*/ _load_setup(/*@__PURE__*/ $load_Dialog_trigger(($_) => import("./v:dialog.marko.setup.mjs")));
let $load_Footer_setup = /*@__PURE__*/ _load_setup(/*@__PURE__*/ $load_Footer_trigger(($_) => import("./v:footer.marko.setup.mjs")));
const $if_content__setup = ($scope) => $load_Dialog_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%/&", $if_content__setup);
const $open = /*@__PURE__*/ _let("open/4", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, true);
}));
function $setup($scope) {
	$load_Footer_setup($scope, $scope["#childScope/3"], $scope["#text/2"]);
	$open($scope, false);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// v:dialog.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];

// v:footer.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
