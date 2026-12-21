// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D%b ;<main><!><button>+</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let outer = ["a"];
	let inner = ["x"];
	_html("<main>");
	_for_of(outer, (o) => {
		const $scope1_id = _scope_id();
		_for_of(inner, (i) => {
			const $scope2_id = _scope_id();
			_html(`<div>${_text_mark($scope2_id, "#text/0", o)}${_text_mark($scope2_id, "#text/1", i, 2)}</div>`);
			_scope($scope2_id, {}, "__tests__/template.marko", "5:6");
		}, 0, $scope1_id, "#text/0", 1, 1, 0, 0, 1);
		_scope($scope1_id, { o }, "__tests__/template.marko", "4:4", { o: "4:8" });
	}, 0, $scope0_id, "#text/0");
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/outer#1", outer);
	_patch_let($scope0_id, "__tests__/template.marko/fill/inner#2", inner);
	_scope($scope0_id, {
		outer,
		inner
	}, "__tests__/template.marko", 0, {
		outer: "1:6",
		inner: "2:6"
	});
}, 1);
