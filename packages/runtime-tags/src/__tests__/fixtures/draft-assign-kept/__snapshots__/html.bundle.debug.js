// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 1;
	let d = n % 2;
	_html(`<p>${_text_mark($scope0_id, "#text/0", d)}</p><button>assign</button>${_el_mark($scope0_id, "#button/1")}<button>source</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		n,
		d
	}, "__tests__/template.marko", 0, {
		n: "1:6",
		d: "2:8"
	});
}, 1);
