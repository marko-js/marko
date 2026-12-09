// template.marko
_shells({ a: "a a4!a2;D l ;<em> </em><button class=toggle>+</button>" });
function $fmt(b) {
	return b + "km";
}
_resume("a0", $fmt);
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let x = 1;
	const fmt = $fmt;
	_html(`<em>${_text_mark($scope0_id, "a", fmt($global$1.brand) + x)}</em><button class=toggle>+</button>${_el_mark($scope0_id, "b")}`);
	_fill_global_subscribe("a1", $scope0_id, 1);
	_script($scope0_id, "a2");
	_patch_write($scope0_id, "wd", fmt, 1);
	_patch_let($scope0_id, "a3", x);
	_scope($scope0_id, {
		c: x,
		d: fmt
	});
}, 1);
