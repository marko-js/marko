// template.marko
const $template = "<div><h1> </h1><button class=root>+</button><!></div>";
const $walks = "E l b%l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;E l b%;<div><h1> </h1><button class=root>+</button><!></div>",
	"__tests__/template.marko/shell#4": "__tests__/template.marko/shell#4 !__tests__/template.marko/effect#1;Db%l ;<p>Seen <!></p><button class=inner>+</button>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<div><h1>${_text_mark($scope0_id, "#text/0", input.title + " #" + count)}</h1><button class=root>+</button>${_el_mark($scope0_id, "#button/1")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let n = 0;
			_html(`<p>Seen ${_text_mark($scope1_id, "#text/0", n, 2)}</p><button class=inner>+</button>${_el_mark($scope1_id, "#button/1")}`);
			_script($scope1_id, "__tests__/template.marko/effect#1");
			_patch_let($scope1_id, "__tests__/template.marko/fill/n#5", n);
			_scope($scope1_id, { n }, "__tests__/template.marko", "5:4", { n: "6:10" });
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#4"], $scope0_reason, 1);
	_html("</div>");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_title+count#3", $fg__input_title && "input_title");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#2", count);
	_scope($scope0_id, {
		input_title: input.title,
		count
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		count: "1:6"
	}) || $fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 0));
}, 1);
