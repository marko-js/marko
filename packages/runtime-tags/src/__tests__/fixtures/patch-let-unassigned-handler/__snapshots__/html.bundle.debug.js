// template.marko
const $template = "<main><em> </em><button>set</button></main>";
const $walks = "E l l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;E l ;<main><em> </em><button>set</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let x = input.foo;
	let count = 0;
	_html(`<main><em>${_text_mark($scope0_id, "#text/0", count, 1, 0, 0)}</em><button>set</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchWrite:x_length", x?.length, 1);
	_scope($scope0_id, { x_length: x?.length }, "__tests__/template.marko", 0, { x_length: ["x.length", "1:6"] });
}, 1);
