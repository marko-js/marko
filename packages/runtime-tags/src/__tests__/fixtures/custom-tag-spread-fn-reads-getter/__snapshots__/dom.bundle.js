// tags/child.marko
const $input__script = _script("b0", ($scope) => _attrs_script($scope, "a"));

// template.marko
function show(getEl) {
	getEl().textContent = "pressed";
}
const $el_getter = /*@__PURE__*/ _el(0);
const $onClick = ($scope) => function() {
	show($el_getter($scope));
};
_resumed.a0 = $onClick;
