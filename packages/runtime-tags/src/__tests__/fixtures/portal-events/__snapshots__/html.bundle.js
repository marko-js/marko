// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let a = 0;
	let b = 0;
	let open = true;
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_script($scope1_id, "a2", 0);
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a");
	_html(`<p class=counts>${_text_mark($scope0_id, "b", a)}:${_text_mark($scope0_id, "c", b, 2)}</p><button class=hit>hit</button><button class=toggle>toggle</button>${_el_mark($scope0_id, "d")}</main>`), _trailers("</body></html>");
	_script($scope0_id, "a3");
	_script($scope0_id, "a4");
	_scope($scope0_id, {
		e: a,
		f: b,
		g: open
	});
}, 1);
