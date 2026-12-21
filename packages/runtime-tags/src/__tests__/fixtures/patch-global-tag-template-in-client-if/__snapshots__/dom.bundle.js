// tags/show-label.marko
const $template = "<i> </i>";
const $walks = "D l";
const $setup__$global_label = /*@__PURE__*/ _fill_global("c0", ($scope) => _text($scope.a, $scope.$.label), "label");
const $setup = $setup__$global_label;
var show_label_default = /*@__PURE__*/ _template("c", $template, "D l", $setup);

// tags/holder.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_tag = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e)));
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_tag);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));

// tags/v:show-label.marko.register-default.js
_resumed.c = show_label_default;
