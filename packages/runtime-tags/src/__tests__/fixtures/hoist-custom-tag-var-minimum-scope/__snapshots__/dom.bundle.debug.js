// tags/child.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $input_value = /*@__PURE__*/ _const("input_value", ($scope) => _return($scope, $_return($scope)));
const $input = ($scope, input) => $input_value($scope, input.value);
const $_return = ($scope) => () => $scope.input_value;
_resumed["__tests__/tags/child.marko/fn/$_return#0"] = $_return;
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input));

// template.marko
const $template = "<pre id=root></pre><pre id=outer></pre><pre id=inner></pre><!><!>";
const $walks = " b b b%c";
const $ref_getter = /*@__PURE__*/ _hoist("ref", "BranchScopes:#text/0", "BranchScopes:#text/3");
const $for_content__ref_getter = /*@__PURE__*/ _hoist("ref", "BranchScopes:#text/0");
const $for_content2__ref_getter = /*@__PURE__*/ _hoist("ref");
const $for_content2__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _debug_el_read($scope._._["#pre/2"]).innerHTML += `${[...$for_content2__ref_getter($scope)].length}; ${$for_content2__ref_getter($scope)()}\n\t`);
const $for_content2__setup = ($scope) => {
	$input_value($scope["#childScope/0"], `${$scope._["#LoopKey"]},${$scope["#LoopKey"]}`);
	_var($scope, "#childScope/0", $for_content2__ref);
	$for_content2__setup__script($scope);
};
const $for_content2__ref = /*@__PURE__*/ _const("ref", ($scope) => _debug_assert_hoist($scope.ref));
const $for_content__for = /*@__PURE__*/ _for_to_unkeyed("#text/0", "", /*@__PURE__*/ ((_w0) => `0${_w0}&`)(""), $for_content2__setup);
const $for_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _debug_el_read($scope._["#pre/1"]).innerHTML += `${[...$for_content__ref_getter($scope)].length}; ${$for_content__ref_getter($scope)()}\n\t`);
const $for_content__setup = ($scope) => {
	$for_content__for($scope, [2]);
	$for_content__setup__script($scope);
};
const $for = /*@__PURE__*/ _for_to_unkeyed("#text/3", "<!><!><!>", "b%", $for_content__setup);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _debug_el_read($scope["#pre/0"]).innerHTML += `${[...$ref_getter($scope)].length}; ${$ref_getter($scope)()}\n\t`);
function $setup($scope) {
	$for($scope, [2]);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
