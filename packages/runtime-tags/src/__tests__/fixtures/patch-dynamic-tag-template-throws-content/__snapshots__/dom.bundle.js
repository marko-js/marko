// tags/card.marko
const $template = "<button>open</button><!><!>";
const $walks = " b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e)));
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_content);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));
function $setup($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $input_content = /*@__PURE__*/ _const(4, $if_content__input_content);

// template.marko
const $catch_content__setup = ($scope) => $setup($scope.a);
const $catch_content__$params = ($scope, err) => $input_content($scope.a, err?.piece);
const $catch_content = _content$1("a3", /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template), /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks), $catch_content__setup, $catch_content__$params);
const $Label_content__input_note = /*@__PURE__*/ _closure_get_setup("a1", 6, ($scope) => _text($scope.a, $scope._.d), 0, "a4", 0);
const $Label_content = /*@__PURE__*/ _content$1("a0", "<b> </b>", "D ", $Label_content__input_note);
_content_closures_resume($Label_content);
