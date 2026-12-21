// template.marko
const $template = "<main><!><button class=step>show</button></main>";
const $walks = "D%b l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D%b ;<main><!><button class=step>show</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const title = $global$1.title + "!";
	let show = false;
	_html("<main>");
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_html(`<button class=read>read</button>${_el_mark($scope1_id, "#button/0")}`);
			_script($scope1_id, "__tests__/template.marko/effect#1");
			_scope($scope1_id, {}, "__tests__/template.marko", "4:4");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button class=step>show</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_fill_global_subscribe("__tests__/template.marko/global/$global_title#2", $scope0_id);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/show#3", show);
	_scope($scope0_id, { title }, "__tests__/template.marko", 0, { title: "1:8" }) || _patch_write($scope0_id, "PatchMarkedWrite:title", title);
}, 1);
