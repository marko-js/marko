// template.marko
_shells({ a: "a !a2; D ;<button> </button>" });
function $valueChange() {}
_resume("a0", $valueChange);
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = $global().data.count;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_fill_global_subscribe("a1", $scope0_id);
	_script($scope0_id, "a2");
	const $countChange = $valueChange || void 0;
	_patch_let($scope0_id, "a3", count, $countChange);
	_patch_bind($scope0_id, "wd", $countChange);
	_scope($scope0_id, {
		c: count,
		d: $countChange
	});
}, 1);
