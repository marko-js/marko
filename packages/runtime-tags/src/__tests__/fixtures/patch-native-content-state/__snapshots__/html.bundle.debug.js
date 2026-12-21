// template.marko
const $template = "<main><section></section><button>+</button></main>";
const $walks = "D b l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D b ;<main><section></section><button>+</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = false;
	_html("<main><section>");
	_attr_content("#section/0", $scope0_id, open ? box_a_default : null, 0);
	_html(`</section>${_el_mark($scope0_id, "#section/0")}<button>+</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#1", open);
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "2:6" });
}, 1);
