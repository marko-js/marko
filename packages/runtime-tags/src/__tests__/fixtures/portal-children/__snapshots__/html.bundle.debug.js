// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button id=go>go</button>${_el_mark($scope0_id, "#button/0")}<div id=a>`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_html("<div>inside</div>");
			_scope($scope1_id, {}, "__tests__/template.marko", "3:14");
			return 0;
		}
	}, $scope0_id, "#div/1", 1, 1, 1, "</div>", 1);
	_portal_body("#a", () => {
		const $scope2_id = _scope_id();
		_html("<span>extra</span>");
	});
	_html("<div id=list>");
	_for_of(open ? [1, 2] : [], (item) => {
		const $scope3_id = _scope_id();
		_html(`<span>${_text_mark($scope3_id, "#text/0", item)}</span>`);
		_scope($scope3_id, {}, "__tests__/template.marko", "5:17");
	}, 0, $scope0_id, "#div/2", 1, 1, 1, "</div>", 1);
	_portal_body("#list", () => {
		const $scope4_id = _scope_id();
		_html("<b>after</b>");
	});
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "1:6" });
}, 1);
