// template.marko
const $template = "<div id=ref></div><button id=increment>Increment</button>";
const $walks = "b b";
const $x__script = _script("__tests__/template.marko/effect/x#1", ($scope) => _lifecycle($scope, {
	x: $scope.x,
	onMount: function() {
		this.w = 1;
		return {
			y: this.x,
			u: 5
		};
	},
	onUpdate: function() {
		document.getElementById("ref").textContent = JSON.stringify(this);
	}
}));
const $x = /*@__PURE__*/ _let("x/1", $x__script);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$x($scope, +$scope.x + 1);
}));
function $setup($scope) {
	$x($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b b", $setup);
