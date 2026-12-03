// template.marko
const $template = "<p> </p><button>button</button><a href=/next>modified</a><a href=/next>keydown</a><a href=/next target=_blank>blank</a><a href=/next download>download</a><a href=mailto:a@example.com>mailto</a><a href=#top>fragment</a><a href=/next>prevented</a><form method=dialog><button>dialog</button></form><a href=https://example.com/next>navigates</a>";
const $walks = "D l b b b b b b b b b b";
const $go__script = _script("__tests__/template.marko_0_go#11", ($scope) => {
	_on($scope["#button/1"], "click", $scope.go);
	_on($scope["#a/2"], "click", $scope.go);
	_on($scope["#a/3"], "keydown", $scope.go);
	_on($scope["#a/4"], "click", $scope.go);
	_on($scope["#a/5"], "click", $scope.go);
	_on($scope["#a/6"], "click", $scope.go);
	_on($scope["#a/7"], "click", $scope.go);
	_on($scope["#form/9"], "submit", $scope.go);
	_on($scope["#a/10"], "click", $scope.go);
});
const $go = _action_resume(/*@__PURE__*/ _let("go/11", ($scope) => {
	$go_pending($scope, $scope.go?.pending);
	$go__script($scope);
}), "go/11", 0, ($_) => $go_pending, "__tests__/template.marko_0_go#11/action");
const $go_pending = /*@__PURE__*/ _const("go_pending", ($scope) => _text($scope["#text/0"], $scope.go_pending ? "pending" : "idle"));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#a/8"], "click", function(ev) {
	ev.preventDefault();
	$scope.go();
}));
function $setup($scope) {
	$go($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
