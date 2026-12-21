// template.marko
const $template = "<form><input name=q><!></form><p> </p>";
const $walks = "D b%lD l";
const $if_content__detail = _let("detail/4", ($scope) => {
	_attr_input_value($scope, "#input/0", $scope.detail, $valueChange3($scope));
	_text($scope["#text/2"], $scope.detail);
});
const $if_content__input_more = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_more#7", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__detail($scope, $scope._.input_more)));
const $if_content__setup__script = _script("__tests__/template.marko/effect#3", ($scope) => {
	_attr_input_value_script($scope, "#input/0");
	_attr_input_value_script($scope, "#input/1");
});
const $if_content__setup = ($scope) => {
	$if_content__input_more._($scope);
	$if_content__kept._($scope);
	$if_content__$valueChange._($scope);
	$if_content__setup__script($scope);
};
const $if_content__kept__OR__$valueChange = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/kept+$valueChange#8", 3, ($scope) => _attr_input_value($scope, "#input/1", $scope._.kept, $scope._.$valueChange));
const $if_content__kept = /*@__PURE__*/ _if_closure("#text/1", 0, $if_content__kept__OR__$valueChange);
const $if_content__$valueChange = /*@__PURE__*/ _if_closure("#text/1", 0, $if_content__kept__OR__$valueChange);
const $kept__OR__$valueChange = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/kept+$valueChange#5", 9, ($scope) => _attr_input_value($scope, "#input/0", $scope.kept, $scope.$valueChange));
const $kept = /*@__PURE__*/ _fill("__tests__/template.marko/fill/kept#4", /*@__PURE__*/ _fill_let("kept/7", ($scope) => {
	_text($scope["#text/2"], $scope.kept);
	$kept__OR__$valueChange($scope);
	$if_content__kept($scope);
}));
const $input_q = $kept;
const $valueChange4 = /*@__PURE__*/ _const("$valueChange", $kept__OR__$valueChange);
const $setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _attr_input_value_script($scope, "#input/0"));
function $setup($scope) {
	$valueChange4($scope, $valueChange2($scope));
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/1", "<input name=detail><input name=copy><span> </span>", " b bD ", $if_content__setup);
const $input_more = /*@__PURE__*/ _const("input_more", ($scope) => {
	$if($scope, $scope.input_more ? 0 : 1);
	$if_content__input_more($scope);
});
const $input = ($scope, input) => {
	$input_q($scope, input.q);
	$input_more($scope, input.more);
};
const $valueChange3 = ($scope) => (_new_detail) => $if_content__detail($scope, _new_detail);
const $valueChange2 = ($scope) => (_new_kept) => $kept($scope, _new_kept);
_resumed["__tests__/template.marko/fn/$valueChange3#1"] = $valueChange3;
_resumed["__tests__/template.marko/fn/$valueChange2#0"] = $valueChange2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
