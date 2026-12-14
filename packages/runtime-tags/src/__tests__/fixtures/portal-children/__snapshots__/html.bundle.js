// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button id=go>go</button>${_el_mark($scope0_id, "a")}<div id=a>`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_html("<div>inside</div>");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b", 1, 1, 1, "</div>", 1);
	_portal_body("#a", () => {
		_scope_id();
		_html("<span>extra</span>");
	});
	_html("<div id=list>");
	_for_of([1, 2], (item) => {
		const $scope3_id = _scope_id();
		_html(`<span>${_text_mark($scope3_id, "a", item)}</span>`);
		_scope($scope3_id, {});
	}, 0, $scope0_id, "c", 1, 1, 1, "</div>", 1);
	_portal_body("#list", () => {
		_scope_id();
		_html("<b>after</b>");
	});
	_script($scope0_id, "a0");
	_scope($scope0_id, { f: open });
}, 1);
