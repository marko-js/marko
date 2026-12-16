// template.marko
const $template = "<button>change</button><button>edit</button><p> </p>";
const $walks = " b bD l";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b bD ;<button>change</button><button>edit</button><p> </p>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	let value = count;
	_html(`<button>change</button>${_el_mark($scope0_id, "#button/0")}<button>edit</button>${_el_mark($scope0_id, "#button/1")}<p>${_text_mark($scope0_id, "#text/2", value)}</p>`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#3/fill", count);
	_scope($scope0_id, {
		count,
		value
	}, "__tests__/template.marko", 0, {
		count: "1:6",
		value: "2:8"
	});
}, 1);
