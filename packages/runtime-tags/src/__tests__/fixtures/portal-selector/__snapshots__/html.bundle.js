// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button id=go>go</button>${_el_mark($scope0_id, "a")}<div id=a></div><div id=b></div>`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_portal_class("div:not(.taken)", "taken");
			_portal_resume($scope1_id, "a1", 1, { "S1": "div:not(.taken)" }, 0, "S1");
			_portal_body("div:not(.taken)", () => {
				_scope_id();
				_html("<span>modal</span>");
			}, $scope1_id, "b");
			_script($scope1_id, "a2", 0);
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "a3");
	_scope($scope0_id, { c: open });
}, 1);
