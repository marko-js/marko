// tags/child.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = ($_) => {};
const $input__script = _script("__tests__/tags/child.marko/effect/input#0", ($scope) => $scope.input.action());
const $input = /*@__PURE__*/ _const("input", $input__script);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", "", "", 0, $input);

// tags/source.marko
const $template$1 = "<div></div>";
const $walks$1 = " b";
function $setup$1($scope) {
	_return($scope, $_return($scope));
}
const $_return = ($scope) => () => ({
	setHtml(value) {
		_debug_el_read($scope["#div/0"]).innerHTML = value;
	},
	addClass(value) {
		_debug_el_read($scope["#div/0"]).classList.add(value);
	}
});
_resumed["__tests__/tags/source.marko/fn/$_return#0"] = $_return;
var source_default = /*@__PURE__*/ _template("__tests__/tags/source.marko", $template$1, " b", /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}`)("", $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&0${_w1}&`)("", " b");
const $api_getter = /*@__PURE__*/ _hoist("api");
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => $api_getter($scope)().setHtml("works"));
function $setup($scope) {
	$input($scope["#childScope/0"], { action: $action($scope) });
	$setup$1($scope["#childScope/1"]);
	_var($scope, "#childScope/1", $api);
	$setup__script($scope);
}
const $api = /*@__PURE__*/ _const("api", ($scope) => _debug_assert_hoist($scope.api));
const $action = ($scope) => function() {
	$api_getter($scope)().addClass("child");
};
_resumed["__tests__/template.marko/fn/$action#0"] = $action;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
