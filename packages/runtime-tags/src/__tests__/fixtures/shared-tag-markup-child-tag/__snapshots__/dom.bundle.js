// tags/counter.marko
const $template$1 = "<button class=count> </button>";
const $walks = " D l";
const $count = /*@__PURE__*/ _let(2, ($scope) => _text($scope.b, $scope.c));
const $setup__script$1 = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.c + 1);
}));
function $setup$1($scope) {
	$count($scope, 0);
	$setup__script$1($scope);
}

// tags/panel.marko
const $template = "<!><!>";
_shared_ready("c0");
const $shared_content__setup = ($scope) => $setup$1($scope.a);
const $shared = /*@__PURE__*/ _shared(0, "c0", 0, /*@__PURE__*/ ((_w0) => `<aside>${_w0}</aside>`)($template$1), /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)($walks), $shared_content__setup);
const $setup = $shared;

// template.marko
const $if_content__setup = ($scope) => $setup($scope.a);
const $if = /*@__PURE__*/ _if(0, /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("c"), $if_content__setup);
const $show = /*@__PURE__*/ _let(3, ($scope) => $if($scope, $scope.d ? 0 : 1));
const $setup__script = _script("a0", ($scope) => _on($scope.c, "click", function() {
	$show($scope, !$scope.d);
}));
