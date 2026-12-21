// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let visible = true;
	let inner = true;
	_html(`<button id=t>t</button>${_el_mark($scope0_id, "#button/0")}<button id=i>i</button>${_el_mark($scope0_id, "#button/1")}<div id=c>`);
	_show_start(visible, 1, 1, "</div>");
	_if(() => {
		if (inner) {
			const $scope1_id = _scope_id();
			_html("<b>B</b>");
			_scope($scope1_id, {}, "__tests__/template.marko", "5:28");
			return 0;
		}
	}, $scope0_id, "#text/3", 1, 1, 0, 0, 1);
	_html("<i>tail</i>");
	_show_end($scope0_id, "#div/2", visible, 1, 1, "</div>");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		visible,
		inner
	}, "__tests__/template.marko", 0, {
		visible: "1:6",
		inner: "2:6"
	});
}, 1);
