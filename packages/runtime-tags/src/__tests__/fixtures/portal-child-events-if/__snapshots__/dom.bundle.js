// tags/child.marko
const $setup = ($_) => {};
const $input_onHit__script = _script("b1", ($scope) => _portal_on($scope, 0, document.body, "click", function() {
	$scope.c();
}));
const $input_onHit = /*@__PURE__*/ _const(2, $input_onHit__script);

// template.marko
const $if_content__hits = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input_onHit($scope.a, $onHit($scope)));
const $if_content__setup = ($scope) => {
	$if_content__hits._($scope);
	/* @__PURE__ */ $setup($scope.a);
};
const $if = /*@__PURE__*/ _if(0, "", /*@__PURE__*/ ((_w0) => `/${_w0}&`)(""), $if_content__setup);
const $show = /*@__PURE__*/ _let(3, ($scope) => $if($scope, $scope.d ? 0 : 1));
const $hits = /*@__PURE__*/ _let(4, ($scope) => {
	_text($scope.c, $scope.e);
	$if_content__hits($scope);
});
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function(e) {
	e.stopPropagation();
	$show($scope, !$scope.d);
}));
const $onHit = ($scope) => function() {
	$hits($scope._, +$scope._.e + 1);
};
_resumed.a0 = $onHit;
