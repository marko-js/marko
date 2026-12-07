// template.marko
function show(getEl) {
	getEl().textContent = "pressed";
}
const $Btn_content__input__script = _script("a2", ($scope) => _attrs_script($scope, "a"));
const $el_getter = /*@__PURE__*/ _el(0);
const $onClick = ($scope) => function() {
	show($el_getter($scope));
};
_resumed.a0 = $onClick;
