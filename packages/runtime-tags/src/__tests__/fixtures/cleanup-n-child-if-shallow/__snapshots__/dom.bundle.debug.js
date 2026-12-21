// tags/child.marko
const $template$1 = "<div>a</div><span>b</span><p>c</p>";
const $walks$1 = "d";
const $setup$1 = ($_) => {};
const $input__script = _script("__tests__/tags/child.marko/effect/input#0", ($scope) => {
	$scope.input.write("mounted");
	onAbort($scope, 0, () => {
		$scope.input.write("destroyed");
	});
});
const $input = /*@__PURE__*/ _const("input", ($scope) => {
	$signalReset($scope, 0);
	$input__script($scope);
});
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, "d", 0, $input);

// template.marko
const $template = "<button>Toggle</button><div></div><!><!>";
const $walks = " b b%c";
const $if_content__setup = ($scope) => $input($scope["#childScope/0"], { write: $write($scope) });
const $if = /*@__PURE__*/ _if("#text/2", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("d"), $if_content__setup);
const $show = /*@__PURE__*/ _let("show/3", ($scope) => $if($scope, $scope.show ? 0 : 1));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$show($scope, !$scope.show);
}));
function $setup($scope) {
	$show($scope, true);
	$setup__script($scope);
}
const $write = ($scope) => function(state) {
	_debug_el_read($scope._["#div/1"]).innerHTML = state;
};
_resumed["__tests__/template.marko/fn/$write#0"] = $write;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
