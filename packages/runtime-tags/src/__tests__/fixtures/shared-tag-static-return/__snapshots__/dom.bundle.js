// tags/theme.marko
const $template = "<span> </span>";
const $shared_content__theme = /*@__PURE__*/ _const(0, ($scope) => _return($scope, $scope.a));
const $shared_content__setup = ($scope) => $shared_content__theme($scope, { name: "dark" });
const $shared = /*@__PURE__*/ _shared(1, "b0", ($_) => $theme, 0, 0, $shared_content__setup);
const $theme = _shared_var_resume("b1", ($scope, theme) => _text($scope.a, theme?.name), 1);
const $setup = $shared;

// template.marko
const $if_content__setup = ($scope) => $setup($scope.a);
const $if = /*@__PURE__*/ _if(1, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $if_content__setup);
const $show = /*@__PURE__*/ _let(3, ($scope) => $if($scope, $scope.d ? 0 : 1));
const $setup__script = _script("a0", ($scope) => _on($scope.c, "click", function() {
	$show($scope, true);
}));
