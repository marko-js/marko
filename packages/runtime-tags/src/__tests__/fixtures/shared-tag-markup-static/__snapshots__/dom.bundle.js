// tags/sprites.marko
const $template = "<!><svg class=icon><use href=#dot></use></svg>";
_shared_ready("b0");
const $shared = /*@__PURE__*/ _shared(0, "b0", 0, "<svg hidden><symbol id=dot viewBox=\"0 0 2 2\"><circle cx=1 cy=1 r=1></circle></symbol></svg>");
const $setup = $shared;

// template.marko
const $if_content__setup = ($scope) => $setup($scope.a);
const $if = /*@__PURE__*/ _if(2, /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template), /*@__PURE__*/ ((_w0) => `b/${_w0}&`)("c"), $if_content__setup);
const $show = /*@__PURE__*/ _let(4, ($scope) => $if($scope, $scope.e ? 0 : 1));
const $setup__script = _script("a0", ($scope) => _on($scope.d, "click", function() {
	$show($scope, true);
}));
