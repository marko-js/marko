// template.marko
const $template = "<main><h1> </h1><button>read</button><p> </p></main>";
const $walks = "E l bD m";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;E l bD ;<main><h1> </h1><button>read</button><p> </p></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let read = "";
	_html(`<main><h1>${_text_mark($scope0_id, "#text/0", $global$1.brand, 1, 4, 0)}</h1><button>read</button>${_el_mark($scope0_id, "#button/1")}<p>${_text_mark($scope0_id, "#text/2", read, 1, 0, 0)}</p></main>`);
	_fill_global_subscribe("__tests__/template.marko/global/$global_brand#1", $scope0_id);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
