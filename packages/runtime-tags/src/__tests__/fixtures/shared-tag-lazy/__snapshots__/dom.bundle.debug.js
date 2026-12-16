// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!><!>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b%/&b/${_w0}&`)($walks$1);
const $load_Lazy_trigger = /*@__PURE__*/ _load_trigger("ready:__tests__/lazy.marko", /*@__PURE__*/ _load_idle_trigger());
let $load_Lazy_setup = /*@__PURE__*/ _load_setup(/*@__PURE__*/ $load_Lazy_trigger(($_) => import("./v:lazy.marko.setup.mjs")));
function $setup($scope) {
	$load_Lazy_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
	$setup$1($scope["#childScope/2"]);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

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

// lazy.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
var lazy_default = /*@__PURE__*/ _template("__tests__/lazy.marko", $template, $walks, $setup);

// v:lazy.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
